import { useState } from "react";
const FormWrapper = ({ onGetPrd, onResetPrd, onSearch }) => {
  const [search, setSearch] = useState("");
  const removeSearchText = () => {
    setSearch("");
    onSearch("");
  };
  const onChange = (e) => {
    setSearch(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <div className="form-wrapper">
      <form className="form-wrap">
        <input
          type="text"
          className="searchInput"
          value={search}
          onChange={onChange}
        />
        <span
          className={`fa fa-times btn-delete ${search ? "active" : ""}`}
          onClick={removeSearchText}
        >
        </span>
      </form>
      <button onClick={onGetPrd} className="btn">
        상품 가져오기
      </button>
      <button onClick={onResetPrd} className="btn">
        상품 지우기
      </button>
    </div>
  );
};
export default FormWrapper;
