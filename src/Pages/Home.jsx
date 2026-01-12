import Header from "../Components/Header";
import UserForm from "../Components/UserForm";
import UserList from "../Components/UserList";

function Home({ users, setUsers }) {
  return (
    <>
      <Header title="User Management CRUD" />

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        <UserForm users={users} setUsers={setUsers} />
        <UserList users={users} setUsers={setUsers} />
      </main>
    </>
  );
}

export default Home;
