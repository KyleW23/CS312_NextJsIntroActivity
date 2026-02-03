import type {
    GetServerSideProps,
    GetServerSidePropsContext,
    InferGetServerSidePropsType,
    NextPage,
    PreviewData,
} from 'next';
import { ParsedUrlQuery } from 'querystring';
import { fetchCars } from '@/utils/fetchCars';
import Head from 'next/head';
import Link from 'next/link';

type responseItemType = {
    id: string;
    make: string;
    model: string;
};

const CarsSSR: NextPage = (
    props: InferGetServerSidePropsType<typeof getServerSideProps>,
) => {
    const output = props.data.map((item: responseItemType, idx: number) => {
        return (
            <>
                <li key={`name-${idx}`}>
                    <h3>
                        {item.make} {item.model}
                    </h3>
                    <p>ID: {item.id} </p>
                </li>
            </>
        );
    });

    return (
        <>
            <Head>
                <title>Cars SSR</title>
                <meta name='description' content='Server Side Rendering Cars' />
                <meta
                    name='viewport'
                    content='width=device-width, initial-scale=1'
                />
            </Head>
            <Link href='/cars-ssg'> Server Side Rendering </Link>
            <ul>{output}</ul>
        </>
    );
};

export const getServerSideProps: GetServerSideProps = async (
    context: GetServerSidePropsContext<ParsedUrlQuery, PreviewData>,
) => {
    let data: responseItemType[] | [] = [];
    try {
        data = await fetchCars();
    } catch (error) {
        console.log(error);
    }
    return {
        props: {
            data,
        },
    };
};
export default CarsSSR;
