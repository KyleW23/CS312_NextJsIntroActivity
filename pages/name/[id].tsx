import type {
    GetServerSideProps,
    GetServerSidePropsContext,
    InferGetServerSidePropsType,
    NextPage,
    PreviewData,
} from 'next';
import { ParsedUrlQuery } from 'querystring';
import { fetchNameById, responseItemType } from '@/utils/fetchNames';
import Head from 'next/head';

const NameSSR: NextPage = (
    props: InferGetServerSidePropsType<typeof getServerSideProps>,
) => {
    const output = props.names.map((item: responseItemType, idx: number) => {
        return (
            <li key={`name-${idx}`}>
                {item.id}: {item.name}
            </li>
        );
    });
    return (
        <>
            <Head>
                <title>{props.data.name}</title>
                <meta name='description' content='Name from id' />
                <meta
                    name='viewport'
                    content='width=device-width, initial-scale=1'
                />
            </Head>
            <ul>{output}</ul>
        </>
    );
};

export const getServerSideProps: GetServerSideProps = async (
    context: GetServerSidePropsContext<ParsedUrlQuery, PreviewData>,
) => {
    let names: responseItemType[] | [] = [];
    try {
        names = await fetchNameById();
    } catch (error) {}
    return {
        props: {
            names,
        },
    };
};

export default NameSSR;
