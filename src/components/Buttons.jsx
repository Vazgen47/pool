export function Buttons({ fillPool, emptyPool }) {
    return (
        <div className="Buttons">
            <button onClick={fillPool}>Add</button>
            <button onClick={emptyPool}>Remove</button>
        </div>
    );
}
