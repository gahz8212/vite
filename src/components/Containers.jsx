import { useState } from "react";
import axios from "axios";
import FormWrapper from "./FormWrapper";
import WrapPrd from "./WrapPrd";
const Containers = () => {
  const [prdList, setPrdList] = useState([]);
  const [prdList2, setPrdList2] = useState([]);
  const onGetPrd = async () => {
    const {
      data: { list },
    } = await axios.get("/mock/prd.json");
    setPrdList(list);
    setPrdList2(list);
  };
  const onResetPrd = () => {
    setPrdList([]);
    setPrdList2([]);
  };
  const onSearch = (search) => {
    console.log("search", search);
    if (search === "") {
      setPrdList2(prdList);
    } else {
      const searchList = prdList.filter(
        (item) =>
          item.title.toLowerCase().includes(search) ||
          item.description.toLowerCase().includes(search)
      );
      setPrdList2(searchList);
    }
  };
  return (
    <div className="containers">
      <FormWrapper
        onSearch={onSearch}
        onGetPrd={onGetPrd}
        onResetPrd={onResetPrd}
      />
      <div className="Wrapper-prd">
        {prdList2.map((item) => (
          <WrapPrd
            key={item.id}
            title={item.title}
            img={item.img}
            description={item.description}
          />
        ))}
      </div>
    </div>
  );
};
export default Containers;
