const people = [
  { name: "Biswadeep Roy", dob: "05-07-2002" },
  { name: "Paramita Das", dob: "25-05-1997" },
  { name: "Tanima Pal", dob: "21-08-2004" },
  { name: "Dipanwita Mondal", dob: "01-11-2001" },
  { name: "Tandra Mondal", dob: "21-01-2002" },
  { name: "Ayan Dhibar", dob: "22-09-2002" },
  { name: "Gourab Das", dob: "27-09-2002" },
  { name: "Indrakshi Ghosh", dob: "15-05-2002" },
  { name: "Susobhan Bagdi", dob: "13-05-2002" },
  { name: "Ankita Barman", dob: "04-07-2002" },
  { name: "Anuska Das", dob: "30-08-2002" },
  { name: "Sneha Jha", dob: "22-07-2003" },
  { name: "Yogesh Kumar", dob: "24-10-2003" },
  { name: "Prakriti Pranjal", dob: "25-12-2002" },
  { name: "Chanchal Suman", dob: "01-01-2004" },
  { name: "Rajashree Hemrom", dob: "15-02-2002" },
  { name: "Prahlad Mukherjee", dob: "30-08-2002" },
  { name: "Md Injamam", dob: "21-11-2002" },
  { name: "Mrinal Kanti Sing", dob: "01-11-1999" },
  { name: "Chhottulal Murmu", dob: "12-02-2001" },
  { name: "Abhijit Baskey", dob: "19-04-2000" },
  { name: "Pijush Pauria", dob: "21-10-2002" },
  { name: "Sima Kumari Shaw", dob: "20-10-2001" },
  { name: "Soumyajit Sinha", dob: "04-09-2002" },
  { name: "Rajendra Konai", dob: "05-11-2001" },
  { name: "Mohibul Khan", dob: "15-09-2001" },
  { name: "Labanya Ghosh", dob: "05-11-1996" },
  { name: "Rajarshi Majumdar", dob: "09-05-2002" },
  { name: "Uma Ray", dob: "04-05-2003" },
  { name: "Puja Bandopadhyay", dob: "22-09-2002" },
  { name: "Ananya Saha", dob: "08-10-2002" },
  { name: "Asit Shil", dob: "26-04-2002" },
  { name: "Poushali Das", dob: "24-12-2001" },
  { name: "Sulekha Hansda", dob: "19-06-2001" },
  { name: "Suman Saha", dob: "25-07-2002" },
  { name: "Santanu Kumar Panda", dob: "20-02-2002" },
  { name: "Rahul Mandal", dob: "15-10-1999" },
  { name: "Srijani Kargupta", dob: "05-03-2002" },
  { name: "Sayan Bose", dob: "08-12-2001" },
  { name: "Paramita Saha", dob: "22-11-2000" },
  { name: "Amit Kumbhakar", dob: "11-04-2002" },
  { name: "Keya Bhowal", dob: "01-01-2002" },
  { name: "Bishnu Das", dob: "20-10-2001" },
  { name: "Arpita Sarkar", dob: "01-10-2002" },
  { name: "Barsha Debnath", dob: "11-06-2002" },
  { name: "Subhamay Mondal", dob: "21-10-2001" },
  { name: "Suman Baski", dob: "25-08-2000" },
  { name: "Mehbub Alom Choudhury", dob: "15-12-2002" },
  { name: "Krishnagopal Thakur", dob: "03-01-2001" },
  { name: "Rafia Tasnim", dob: "15-08-2002" },
  { name: "Babli Chetia", dob: "07-03-2002" },
  { name: "Disha Das", dob: "21-06-2003" },
  { name: "Rizia Sultana", dob: "08-03-2001" },
  { name: "Antara Saha", dob: "23-12-2003" },
  { name: "Farhana Parvin", dob: "30-06-2002" },
  { name: "Sahina Khatun", dob: "31-10-2002" },
  { name: "Minati Dhal", dob: "14-12-2001" },
  { name: "Pradeep Majhi", dob: "20-09-2002" },
  { name: "Balaram Urlaka", dob: "16-07-2003" },
  { name: "Md Ehtesham Husain", dob: "17-08-2001" },
  { name: "Bishwajit Barik", dob: "23-09-2002" },
  { name: "Pujarani Nayak", dob: "07-06-2004" },
  { name: "Rojalini Nayak", dob: "10-03-2000" },
  { name: "Prajna Priyadarshani Biswal", dob: "01-04-2002" },
  { name: "Seemarani Barick", dob: "23-02-2002" },
  { name: "Manas Ranjan Sahu", dob: "21-10-2003" },
  { name: "Amiri Kumar Pattanaik", dob: "02-02-2004" },
  { name: "Raneesh Krishna P", dob: "02-12-2000" },
  { name: "Juna Sahoo", dob: "02-03-2003" },
  { name: "Kabyashree Barik", dob: "05-02-2001" },
  { name: "Dipesh Kumar", dob: "05-03-1995" },
  { name: "Sarnali Naiya", dob: "11-06-2002" },
  { name: "Deepak Kumar", dob: "28-10-2004" },
  { name: "Gour Konai", dob: "02-04-2003" },
  { name: "Biswajit Das", dob: "23-02-2003" },
  { name: "Daiyeta Ghosh", dob: "24-02-2003" },
  { name: "Arpita Priyadarsini", dob: "17-04-2002" }
];

function showSuggestions() {
  const input = document.getElementById("nameInput").value.toLowerCase();
  const suggestions = document.getElementById("suggestions");
  const result = document.getElementById("result");

  suggestions.innerHTML = "";
  result.innerHTML = "";

  if (input === "") return;

  const matches = people.filter(p =>
    p.name.toLowerCase().startsWith(input)
  );

  matches.forEach(person => {
    const li = document.createElement("li");
    li.textContent = person.name;
    li.onclick = () => {
      document.getElementById("nameInput").value = person.name;
      suggestions.innerHTML = "";
      result.innerHTML = `Date of Birth: ${person.dob}`;
    };
    suggestions.appendChild(li);
  });
}