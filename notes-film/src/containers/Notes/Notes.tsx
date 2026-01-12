import FormCard from "../../component/FormCard/FormCard.tsx";
import {useState} from "react";


interface Item {
    id: number;
    name: string;
}


const Notes = () => {
    const [value, setValue] = useState("");
    const [items, setItems] = useState<Item[]>([]);
    const [i, setI] = useState(0);
    const [editId, setEditId] = useState<number | null>(null);

    const handleSubmit = () => {
        if (!value.trim()) return;

        if (editId !== null) {
            setItems(prev =>
                prev.map(item =>
                    item.id === editId
                        ? { ...item, name: value.trim() }
                        : item
                )
            );
            setEditId(null);
        } else {
            setI(prev=> prev + 1);
            setItems(prev => [
                ...prev,
                {
                    id: Date.now(),
                    name: value.trim(),
                }
            ]);
        }
        setValue("");
    };


    const deleteItem = (id: number) => {
        setItems(prev => prev.filter(item => item.id !== id));
    };


    return (
        <>
            <div className="row">
                <input value={value}
                       type="text"
                       onChange={e => setValue(e.target.value)}
                       className="col-8 py-2"
                       placeholder="Введите название фильма"></input>
                <button type="submit"
                        className="col-1 ms-2 btn btn-primary"
                        onClick={handleSubmit}
                >{editId ? "Save" : "Add"}</button>
            </div>
            <hr/>
            <div>
                {items.map(item => (
                    <div
                        key={item.id}
                        className="row">
                        <div className="col-8 card my-2"
                             style={{ cursor: "pointer" }}
                             onClick={() => {
                                 setValue(item.name);
                                 setEditId(item.id);
                             }}>
                            <FormCard
                                name={item.name}
                                number={i}
                            />
                        </div>
                        <div className="col-3 mt-4">
                            <button type="button"
                                    className="btn-close"
                                    aria-label="close"
                                    onClick={() => {deleteItem(item.id)}}
                            ></button>
                        </div>

                    </div>
                ))}

            </div>
        </>

    );
};

export default Notes;