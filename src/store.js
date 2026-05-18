export const initialStore=()=>{
  return{
    message: null,
    character: [],
    planets: [],
    vehicles: [],
    favorites: []
  }
}

export default function storeReducer(store, action = {}) {
  switch(action.type){
    case 'set_character':

      return {
        ...store,
        character: action.payload
      };

    case 'set_planets':

      return {
        ...store,
        planets: action.payload
      };

    case 'set_vehicles':

      return {
        ...store,
        vehicles: action.payload
      };

    case 'add_favorites':

      return {
        ...store,
        favorites:  [...store.favorites, action.payload]
      };

    case "remove_favorite":
      return {
        ...store,
        favorites: store.favorites.filter((fav) => fav.uid !== action.payload)
      };
    default:
      throw Error('Unknown action.');
  }    
}
