import { useSelector } from 'react-redux';

const UserDetail = () => {
  const user = useSelector((state) => state.user);

  return (
    <div className="absolute right-0 mt-2 w-[300px] bg-white shadow-lg rounded-lg p-4">
      <div className="flex flex-col items-center">
        <img
          src={user.image}
          alt="User"
          className="w-16 h-16 rounded-full border-2 border-gray-300"
        />
        <h2 className="mt-2 text-lg font-semibold">{user.name}</h2>
        <p className="text-sm text-gray-600">{user.email}</p>
        <p className="text-sm text-gray-600">{user.phone}</p>
      </div>
    </div>
  );
};

export default UserDetail;
