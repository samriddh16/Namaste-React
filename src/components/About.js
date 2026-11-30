import UserClass from "./UserClass";
import React from "react";
import UserContext from "../Utils/userContext";

class About extends React.Component {
    constructor(props) {
        super(props);
        // console.log("Parent Constructor");
    }
    componentDidMount() {
        // console.log("Parent Component Did Mount");
    }
    render() {
        // console.log("Parent Component");
        return (
            <div className="About-div">
                <h1>About Team</h1>
                <div>
                    LoggedIn User
                    <UserContext.Consumer>
                        {({loggedInUser}) => (
                            <h1 className="text-xl font-bold">{loggedInUser}</h1>
                        )}
                    </UserContext.Consumer>
                </div>
                <UserClass name={"Samriddh"} location={"Pune"}/>
            </div>
        );
    }
}

export default About;