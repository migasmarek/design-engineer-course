export default function ShowsCount({ count }: { count: number }) {
    console.log("render showsCount");
    return (
        <p>Current count: {count}</p>
    )
}