type Item = {
    id: number;
    name: string;
    calories: number;
};

type ListProps = {
    items?: Item[];
    category?: string;
    minCalories?: number;
};

function List({ items = [], category = "Items", minCalories = 100 }: ListProps) {

    //items.sort((a, b) => a.name.localeCompare(b.name)); //ALPHABETICAL
    //items.sort((a, b) => b.name.localeCompare(a.name)); // REVERSE ALPHABETICAL
    //items.sort((a, b) => a.calories - b.calories); // NUMERIC
    //items.sort((a, b) => b.calories - a.calories); // REVERSE NUMERIC

    //const lowCalItems = items.filter(item => item.calories < 100);
    const highCalItems = items.filter(item => item.calories >= minCalories);

    const listItems = highCalItems.map(item => <li key={item.id}>
                                                    {item.name}: &nbsp;
                                                    <b>{item.calories}</b></li>);

    return(
        <>
            <h3>{category}</h3>
            <ol>{listItems}</ol>
        </>
    );
}
export default List
