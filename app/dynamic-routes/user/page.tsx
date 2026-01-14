import Link from "next/link";

const UsersList = () => {
  return (
    <div>
      <ul>
        first 2 codes are same
        <li>
          <Link href="/dynamic-routes/user/1"> User 1 </Link>
        </li>
        <li>
          <Link href="user/2">User 2</Link>
        </li>
        <li>
          <Link href="user/3">User 3</Link>
        </li>
      </ul>
    </div>
  );
};

export default UsersList;
