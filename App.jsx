import React from 'react';
//import { useEffect } from 'react';
//import { useState } from 'react'
//import Navbar from './Components/Navbar'
//import NewsItem from './Components/NewsItem'
const App = () => {
    const [category, setCategory] = useState("general");
    return (
        <div>
            <Navbar setCategory={ setCategory} />
            <NewsBoard category={ category } />
  
        </div>

    );
};
export default App;



const Navbar = ({setCategory }) => {
    retur
        (
            <nav className="navbar navbar-expand-lg bg-body-tertiary" data-bs-theme="dark">
                <div className="container-fluid">
                    <a className="navbar-brand" href="#">Navbar</a>
                    <button className="navbar-toggler" type="button"
                        data-bs-toggle="collapse" data-bs-target="#navbarNav"
                        aria-controls="navbarNav" aria-expanded="false"
                        aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav">
                            <li className="nav-item">
                                <div className="nav-link" onClick={()=> setCategory("technology")} >Technology</div>
                            </li>
                            <li className="nav-item">
                                <div className="nav-link" onClick={()=> setCategory("business")} >Business</div>
                            </li >
                            <li className="nav-item">
                                <div className="nav-link" onClick={()=> setCategory("health")} >Health</div>
                            </li >
                            <li className="nav-item">
                                <div className="nav-link" onClick={()=> setCategory("sports")} >Sports</div>
                            </li >
                            <li className="nav-item">
                                <div className="nav-link" onClick={()=> setCategory("entertainment")} >Entertainment</div>
                            </li >
                        </ul>
                    </div>
                </div>
            </nav>

        );
};

const NewsItem = ({ title, description, src, url }) => {
    return
    (
        <div>
            <div class="spinner-border" role="status">
                <span class="visually-hidden">Loading...</span>
            </div>
            <div>
                <h2 className="text-center"> Latest <span className="badge bg-danger"> News</span>  </h2>
                {articles.map((news, index) => {
                    return <NewsItem key={index} title={news.title} description={news.description} imageUrl={news.urlToImage} src={news.urlToImage} url={news.url} />
                })}
            </div>

            <div>
                <div className="card" style={{ maxWidth: "345px" }} >
                    <img src={src} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">{title}</h5>
                        <p className="card-text"> {description} </p>
                        <a href={url} className="btn btn-primary">Read More</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

const NewsBoard = ({ category }) =>
{
    const [articles, setArticles] = useState([]);

    useEffect(() =>
    {
        let url = 'https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${import.meta.env.VITE_API_KEY}'
        fetch(url).then((response) => response.json()).then((data) => setArticles(data.articles));
    }, [category])
    return
    (

        <div>
            <h2 className="text-center"> Latest <span className="badge bg-danger"> News</span>  </h2>

            {articles.map((news, index) => {

                return <NewsItem key={index}
                    title={news.title}
                    description={news.description}
                    imageUrl={news.urlToImage}
                    src={news.urlToImage}
                    url={news.url} />
            })
            }
        </div>
    );
};

