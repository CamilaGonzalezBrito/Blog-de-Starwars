import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Detail = () => {

	const { type, id } = useParams();

	const [detail, setDetail] = useState(null);

	useEffect(() => {

        fetch(`https://www.swapi.tech/api/${type}/${id}`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Error en API");
                }
                return response.json();
            })
            .then((data) => {
                setDetail(data.result.properties);
            })
            .catch((error) => console.log(error));

    }, [id, type]);

	return (

		<div className="container mt-5">

			{detail && (

				<div className="card p-4">

					<h1>{detail.name}</h1>

					<hr />

					{detail.height && (
						<p><strong>Height:</strong> {detail.height}</p>
					)}

					{detail.mass && (
						<p><strong>Mass:</strong> {detail.mass}</p>
					)}

					{detail.gender && (
						<p><strong>Gender:</strong> {detail.gender}</p>
					)}

					{detail.population && (
						<p><strong>Population:</strong> {detail.population}</p>
					)}

					{detail.climate && (
						<p><strong>Climate:</strong> {detail.climate}</p>
					)}

					{detail.model && (
						<p><strong>Model:</strong> {detail.model}</p>
					)}

				</div>

			)}

		</div>

	);
};

export default Detail;