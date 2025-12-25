import MeetupDetail from "@/components/meetups/MeetupDetail";
import {MongoClient, ObjectId} from "mongodb";
import Head from "next/head";

export default function MeetupDetails(props) {
    return <>
        <Head>
            <title>{props.meetupData.title}</title>
            <meta name="description" content="React Single Meetup"/>
        </Head>
        <MeetupDetail address={props.meetupData.address}
                      title={props.meetupData.title}
                      description={props.meetupData.description}
                      image={props.meetupData.image}/>
    </>
}

export const getStaticProps = async (context) => {
    const {meetupId} = context.params;

    const client = await MongoClient.connect('mongodb+srv://papushe9_db_user:5r8iOwMiwP0g2cXn@cluster0.zig56j7.mongodb.net/?appName=Cluster0')
    const db = client.db('meetups');
    const meetupsCollection = db.collection('meetups');
    const meetup = await meetupsCollection.findOne({
        _id: new ObjectId(meetupId)
    });
    await client.close();

    return {
        props: {
            meetupData: {
                title: meetup.title,
                image: meetup.image,
                address: meetup.address,
                description: meetup.description,
                id: meetup._id.toString()
            }
        }
    }
}

export const getStaticPaths = async () => {
    const client = await MongoClient.connect('mongodb+srv://papushe9_db_user:5r8iOwMiwP0g2cXn@cluster0.zig56j7.mongodb.net/?appName=Cluster0')
    const db = client.db('meetups');
    const meetupsCollection = db.collection('meetups');
    const meetups = await meetupsCollection.find({}, {_id: 1}).toArray();
    await client.close();
    return {
        fallback: 'blocking',
        paths: meetups.map(meetup => ({params: {meetupId: meetup._id.toString()}}))
    }
}
