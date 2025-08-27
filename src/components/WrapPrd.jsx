const WrapPrd = ({ title, img, description }) => (
  <div className="wrap-prd">
    <img src={img} alt="foods" />
    <h2 className="title">{title}</h2>
    <div className="description">{description}</div>
  </div>
);
export default WrapPrd;
