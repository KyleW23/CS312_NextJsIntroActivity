import Image from 'next/image';
import { responseItemType } from '@/utils/fetchNames';

export default function NameCard({ data }: { data: responseItemType }) {
    return (
        <div>
            <h1>Welcome {data.name} </h1>
            <p>ID: {data.id}</p>
            <Image
                src='/person-icon.png'
                alt='Person Icon'
                width={50}
                height={50}
            ></Image>
        </div>
    );
}
