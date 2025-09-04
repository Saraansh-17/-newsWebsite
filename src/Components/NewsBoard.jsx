import { useEffect, useState } from "react"
import NewsItem from "./NewsItem"
import './NewsItem.css'

const NewsBoard = ({category}) => {
    const [articles,setArticles] = useState([])

    useEffect(()=>{
        let url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${import.meta.env.VITE_NEWS_API_KEY}`
        fetch(url)
        .then(response => response.json())
        .then(data => setArticles(data.articles))
    },[category])
    return (
        <div>
            <div>
                <h2 className="text-center">
                    Latest  <span className="badge bg-danger">News</span>
                </h2>
            </div>
            <div className="news-item">
            {articles.map((news,index)=>{
                return <NewsItem key={index} title={news.title} desciption={news.description}
                src={news.urlToImage} url={news.url}
                />
            })}
            </div>
        </div>
    )
}

export default NewsBoard
