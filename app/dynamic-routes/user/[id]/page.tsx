type Props = {
  params: Promise<{ id: string }>;
};

const DynamicUser = async ({ params }: Props) => {
  const { id } = await params;
  console.log(await params);

  return <div>DynamicUser : user {id}</div>;
};

export default DynamicUser;

//----------
// "use client";
// import { useParams } from "next/navigation";

// const DynamicUser = () => {
//   const { id: userId } = useParams(); // hook needs client comp

//   return <div>Dynamic User - {userId}</div>;
// };

// export default DynamicUser;
