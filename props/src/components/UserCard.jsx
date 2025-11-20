import PropTypes from "prop-types";

function UserCard({ name = "Mahesh", age = 18 }) {
    return (
        <div style={{ border: "1px solid gray", padding: "10px", width: "200px" }}>
            <h3>User Card</h3>
            <p>Name: {name}</p>
            <p>Age: {age}</p>
        </div>
    );
}

UserCard.propTypes = {
    name: PropTypes.string,
    age: PropTypes.number,
};

export default UserCard;
