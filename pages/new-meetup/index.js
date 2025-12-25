import NewMeetupForm from "@/components/meetups/NewMeetupForm";
import {useRouter} from "next/router";
import Head from "next/head";

export default function NewMeetupPage() {
    const router = useRouter();
    const addMeetupHandler = async (meetupData) => {
        const response = await fetch('/api/new-meetup', {
            method: 'POST',
            body: JSON.stringify(meetupData),
            headers: {
                'Content-Type': 'application/json'
            }
        })
        const data = await response.json();
        router.push('/')
    }
    return <>
        <Head>
            <title>React New Meetup</title>
            <meta name="description" content="React New Meetup"/>
        </Head>
        <NewMeetupForm onAddMeetup={addMeetupHandler}/>
    </>
}
