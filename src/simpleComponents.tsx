function UserCard({
  username,
  followers,
}: {
  username: string;
  followers: number;
}) {
  return (
    <>
      <p>Username: {username}</p>
      <p>Followers: {followers}</p>
    </>
  );
}

function Alert({
  message,
  type,
}: {
  message: string;
  type: "success" | "error";
}) {
  return (
    <p
      style={{ color: type === "success" ? "green" : "red", fontSize: "19px" }}
    >
      {message}
    </p>
  );
}

export default UserCard;
export { Alert };
