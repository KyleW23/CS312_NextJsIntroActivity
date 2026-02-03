export type responseItemType = {
    id: string;
    name: string;
};

export async function fetchNameById(): Promise<responseItemType[]> {
    const url = `https://www.usemodernfullstack.dev/api/v1/users`;
    let data: responseItemType[] = [];

    try {
        const response = await fetch(url);
        data = (await response.json()) as responseItemType[];
    } catch (error) {}

    return data;

    // try {
    //     const response = await fetch(url);
    //     const data = await response.json();
    //     const name = data.find((name: { id: string }) => name.id === id)!;
    //     return name;
    // } catch (error) {
    //     console.log(error);
    //     return error as string;
    // }
}
