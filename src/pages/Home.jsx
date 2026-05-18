import { useEffect } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import CardItem from "../components/CardItem";

const Home = () => {
	const { store, dispatch } = useGlobalReducer();

	const getCharacter = () => {
		fetch("https://www.swapi.tech/api/people")
			.then((response) => response.json())
			.then((data) => {
				dispatch({
					type: "set_character",
					payload: data.results
				});
			});
	};

	const getPlanets = () => {
		fetch("https://www.swapi.tech/api/planets")
			.then((response) => response.json())
			.then((data) => {
				dispatch({
					type: "set_planets",
					payload: data.results
				});
			});
	};

	const getVehicles = () => {
		fetch("https://www.swapi.tech/api/vehicles")
			.then((response) => response.json())
			.then((data) => {
				dispatch({
					type: "set_vehicles",
					payload: data.results
				});
			});
	};

	useEffect(() => {
		getCharacter();
		getPlanets();
		getVehicles();
	}, []);

	return (
		<div className="container mt-4">
			<h2>Characters</h2>

			<div className="d-flex overflow-auto gap-4">
				{store.character.map((person) => {
					return (
						<CardItem
							key={person.uid}
							personaje={person}
							type="people"
						/>
					);
				})}
			</div>

			<h2 className="mt-5">Planets</h2>

			<div className="d-flex overflow-auto gap-4">
				{store.planets.map((planet) => {
					return (
						<CardItem
							key={planet.uid}
							personaje={planet}
							type="planets"
						/>
					);
				})}
			</div>

			<h2 className="mt-5">Vehicles</h2>

			<div className="d-flex overflow-auto gap-4">
				{store.vehicles.map((vehicle) => {
					return (
						<CardItem
							key={vehicle.uid}
							personaje={vehicle}
							type="vehicles"
						/>
					);
				})}
			</div>
		</div>
	);
};

export default Home;