import React from "react";

interface Props {
    name: string;
    number: string;
}

const FormCard: React.FC<Props> = React.memo(({name, number}) => {

    return (
        <div className="pt-3 row">
            <div className="col-9"><p>{name}</p></div>
            <div className="col-3 text-end"><p>#{number}</p></div>
        </div>

    );
}, (prevProps, nextProps) => {
return nextProps.name === prevProps.name && nextProps.number === nextProps.number;
});

export default FormCard;