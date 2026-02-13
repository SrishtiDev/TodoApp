const person ={
    name: "Srishti",
    address:{
        line1: "123 Main St",
        line2: "Apt 4B",
        city: "New York",
    },
    profiles:['twitter']
}

export default function LearningJavaScript() {
  return (
    <div>{person.name} lives in {person.address.line1}</div>
  );
}