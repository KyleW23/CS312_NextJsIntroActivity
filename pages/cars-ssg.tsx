import type {
    GetStaticProps,
    GetStaticPropsContext,
    InferGetStaticPropsType,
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

const CarsSSG: NextPage = (
    props: InferGetStaticPropsType<typeof getServerSideProps>,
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
                <title>Cars SSG</title>
                <meta
                    name='description'
                    content='Static Site Generation Cars'
                />
                <meta
                    name='viewport'
                    content='width=device-width, initial-scale=1'
                />
            </Head>
            <Link href={'/cars-ssr'}> Static Site Generation </Link>
            <ul>{output}</ul>
        </>
    );
};

export const getServerSideProps: GetStaticProps = async (
    context: GetStaticPropsContext<ParsedUrlQuery, PreviewData>,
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
export default CarsSSG;
