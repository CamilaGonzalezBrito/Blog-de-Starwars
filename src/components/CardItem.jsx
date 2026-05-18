import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

const CardItem = ({ personaje, type }) => {

	const { dispatch } = useGlobalReducer();

	const addFavorite = () => {
		dispatch({
			type: "add_favorites",
			payload: personaje
		});
	};

	return (

		<div
			className="card p-3 m-2"
			style={{ minWidth: "250px" }}
		>
            <img
                src={`https://starwars-visualguide.com/assets/img/${type}/${personaje.uid}.jpg`}
                className="card-img-top"
                onError={(e)=>{
                    e.target.src="https://placehold.co/300x200";
                }}
            />
			<h5>{personaje.name}</h5>

			<div className="d-flex justify-content-between mt-3">

				<Link to={`/detail/${type}/${personaje.uid}`}>

					<button className="btn btn-outline-primary">

						Learn more

					</button>

				</Link>

				<button
					className="btn btn-outline-warning btn-sm"
					onClick={addFavorite}
				>

					❤️

				</button>

			</div>

		</div>

	);
};

export default CardItem;