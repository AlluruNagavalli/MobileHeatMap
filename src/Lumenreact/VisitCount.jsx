import React from 'react'
function VisitCount(){
    const[visit, setVisits]=useState(0)
    useEffect(() => {
    fetch('http://localhost:5178/visit')
      .then(res => res.json())
      .then(data => setVisits(data.count))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>This page has been visited {visits} times.</h2>
    </div>
  );

}