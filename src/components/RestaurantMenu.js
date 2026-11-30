import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import useFetchMenu from "../Utils/useFetchMenu";
import {useState} from "react";
import RestaurantCategory from "./RestaurantCategory";

const RestaurantMenu = () => {
    const { resId } = useParams();
    const resInfo = useFetchMenu(resId);
    const [showIndex, setShowIndex] = useState(0);
    const dummy="Passing data from higher node to leaf"

    if (resInfo === null) return <Shimmer />;

    const { name, cuisines, costForTwoMessage } =
        resInfo?.cards[2]?.card?.card?.info;

    const { itemCards } =
        resInfo?.cards[3]?.groupedCard?.cardGroupMap?.REGULAR?.cards[2]?.card?.card;
    console.log(itemCards);


    return (
        <div className="menu">
            <h1>{name}</h1>
            <p>
                {cuisines.join(" , ")} - {costForTwoMessage}
            </p>
            <h2>Menu</h2>
            {categories.map((category, index) => (
                <RestaurantCategory
                    key={category?.card?.card?.title}
                    data={category?.card?.card}
                    showItems={index == showIndex ? true : false}
                    setShowIndex={() => setShowIndex(index)}
                    dummy={dummy}

                />
            ))}
        </div>
    );
};
export default RestaurantMenu;