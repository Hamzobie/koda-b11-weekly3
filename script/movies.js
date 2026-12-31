// const options = {
//   method: 'GET',
//   url: 'https://api.themoviedb.org/3/trending/movie/day?language=en-US',
//   headers: {
//     accept: 'application/json',
//     Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2OTUzNTQ1ZTBmZGQyMjI1ZGVhODBkOWM1NGNiNzZkNSIsIm5iZiI6MTc5ODM3MzMzMS44MjksInN1YiI6IjZiMzBmZmQzYzUwMWZlYjE1MzhiYTFlYiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.64RUpwRTllSzB2xSaDj2-IsK8ttMrsJVKSUm9VbQMaE'
//   }
// };



const movieList = {
  getData : async function(){
    try {
      const options = "data/movie.json"
      const geter = await axios.get(options)
      return geter.data.results
    } catch (err) {
      console.log(err)
      throw err
    }
  },
  consoleData : async function(){
    const data = await this.getData()
    console.log(data)
  }
}

movieList.consoleData()