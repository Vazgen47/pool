export function Pool({ count }) {
    
    const height = `${count * 10}%`;

    return (
        <div className="Pool">
            <div className="Water" style={{ height }}></div>
        </div>
    );
}
