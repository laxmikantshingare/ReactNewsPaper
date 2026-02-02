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
