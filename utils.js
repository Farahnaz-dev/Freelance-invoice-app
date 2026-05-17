export function saveToLocalStorage(key, data){
  localStorage.setItem(key, JSON.stringify(data));
}

export async function fetchClients(){

  try{

    const response = await fetch("https://randomuser.me/api/?results=5&nat=us");

    const data = await response.json();

    return data.results.map(user => ({
      id: Date.now() + Math.random(),
      name: `${user.name.first} ${user.name.last}`,
      email: user.email,
      company: "Freelance Inc.",
      notes: ""
    }));

  }catch(error){

    console.log("Error fetching clients", error);

    return [];
  }
}

export async function fetchQuote(){

  try{

    const response = await fetch("https://zenquotes.io/api/quotes");

    const data = await response.json();

    return {
      text: data[0].q,
      author: data[0].a || "Unknown"
    };

  }catch(error){

    return {
      text:"Stay focused and keep building.",
      author:"Unknown"
    };
  }
}