import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Navbar = () => {

	const { store, dispatch } = useGlobalReducer();

	return (
		<nav className="navbar navbar-light bg-dark px-5">
			
				<Link to="/">
					<span className="navbar-brand text-warning fs-3">STAR WARS</span>
				</Link>
				
				
				<div className="dropdown">

					<button className="btn btn-warning dropdown-toggle" data-bs-toggle="dropdown">Favorites ({store.favorites.length})</button>
					<div className="dropdown-menu" >
					
						{store.favorites.map((favorite) => {
							return (
								<div
									key={favorite.uid}
									className="dropdown-item d-flex justify-content-between align-items-center"
								>
									<span>{favorite.name}</span>

									<button
										className="btn btn-sm btn-danger ms-2"
										onClick={() =>
											dispatch({
												type: "remove_favorite",
												payload: favorite.uid
											})
										}
									>
										x
									</button>
								</div>
							);
						})}
					</div>
					
					
				</div>
					
				
			
		</nav>
	);
};