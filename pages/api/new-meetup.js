import {MongoClient} from "mongodb";
// POST
export const handler = async (req, res) => {

    if (req.method === 'POST') {
        const {body: data} = req

        const client = await MongoClient.connect('mongodb+srv://papushe9_db_user:5r8iOwMiwP0g2cXn@cluster0.zig56j7.mongodb.net/?appName=Cluster0')

        const db = client.db('meetups'); // meetups

        const meetupsCollection = db.collection('meetups');
        const result = await meetupsCollection.insertOne(data);
        await client.close();

        res.status(201).json({message: 'Meetup inserted'})
    }

}

export default handler
