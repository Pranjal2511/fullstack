
import { Wrapper } from "./wrapper.jsx"; 
import { UserCard } from "./components/UserCard.jsx";

export default function App(){
  const users =[
    {
      name:"Virat Kholi",
      role:"BatsMan",
      country:"India"


    },{
    name:"Ms Dhoni",
    role:"Wicket keeper",
    country:"India"
    
  }
];
  return(<div>
    <h1>User Dashboard</h1>


    <Wrapper title ="User list">
      {
    users.map((data)=> (<UserCard data={data} />))  }
    
    </Wrapper>


    <Wrapper title="Product list">   </Wrapper>

    <UserCard data={users[0]} />
    <UserCard data={users[1]} />



  </div>)
}