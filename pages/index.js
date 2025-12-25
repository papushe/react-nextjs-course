import MeetupList from "@/components/meetups/MeetupList";
import {MongoClient} from "mongodb";
import Head from "next/head";

export default function HomePage(props) {
    return <>
        <Head>
            <title>React Meetups</title>
            <meta name="description" content="React Meetups"/>
        </Head>
        <MeetupList meetups={props.meetups}/>
    </>
}

export const getStaticProps = async () => {
    const client = await MongoClient.connect('mongodb+srv://papushe9_db_user:5r8iOwMiwP0g2cXn@cluster0.zig56j7.mongodb.net/?appName=Cluster0')
    const db = client.db('meetups');
    const meetupsCollection = db.collection('meetups');
    const meetups = await meetupsCollection.find().toArray();
    await client.close();
    return {
        props: {
            meetups: meetups.map(({title, image, address, _id}) => ({
                title,
                image,
                address,
                id: _id.toString()
            }))
        },
        revalidate: 1
    }
}

// export const getServerSideProps = async (context) => {
//     console.log(context)
//     const {req, res} = context;
//     return {
//         props: {
//             meetups: DUMMY_MEETUPS
//         }
//     }
// }
