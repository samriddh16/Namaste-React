import { render, screen } from "@testing-library/react";
import RestaurantCard, {PromotedLabel} from "../RestaurantCard";
import MOCK_DATA from "../mocks/resCardMock.json";
import "@testing-library/jest-dom";

it("should render RestaurantCard component with props Data", () => {
    render(<RestaurantCard resData={MOCK_DATA} />);

    const name = screen.getByText("Leon's - Burgers & Wings (Leon Grill)");

    expect(name).toBeInTheDocument();
});

it("should render RestaurantCard component with Promoted Label", () => {
    // Homework - test HOC : withPromtedLabel()
    const RestaurantCardIsPromoted = PromotedLabel(RestaurantCard);

    render(<RestaurantCardIsPromoted resData={MOCK_DATA} />);

    const promotedLabel = screen.getByText("Promoted");

    expect(promotedLabel).toBeInTheDocument();

    const name = screen.getByText("Leon's - Burgers & Wings (Leon Grill)");

    expect(name).toBeInTheDocument();
});