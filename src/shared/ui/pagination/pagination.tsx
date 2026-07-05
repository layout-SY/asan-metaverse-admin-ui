import "./pagination.css";

interface paginationPropTypes {
  page: number;
  pageCount: number;
  handler: Function;
}

const getValues = (x: number, y: number) => {
  const ret: number[] = [];
  if (!x || !y) return ret;
  if (x % 10 == 0) x--;
  const tens = Math.floor(x / 10) * 10;
  if (y >= tens) {
    for (let i = tens; i < tens + 10 && i < y; i++) {
      ret.push(i + 1);
    }
  }
  return ret;
};

// https://fonts.google.com/icons?icon.size=48&icon.color=%23000000&icon.style=Rounded&selected=Material+Symbols+Rounded:arrow_forward_ios:FILL@1;wght@400;GRAD@0;opsz@48

const arrowBackIosIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" height="48px" viewBox="0 -960 960 960" width="48px" fill="currentColor">
    <path d="m368-480 315 315q11 11 11 27.5T683-109q-12 12-28.5 12T626-109L297-438q-9-9-13-20t-4-22q0-11 4-22t13-20l330-330q12-12 28-11.5t28 12.5q11 12 11.5 28T683-795L368-480Z" />
  </svg>
);

// https://fonts.google.com/icons?icon.size=48&icon.color=%23000000&icon.style=Rounded&selected=Material+Symbols+Rounded:arrow_back_ios_new:FILL@1;wght@400;GRAD@0;opsz@48

const arrowForwardIosIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" height="48px" viewBox="0 -960 960 960" width="48px" fill="currentColor">
    <path d="M591-482 276-797q-11-11-11-27.5t11-28.5q12-12 28.5-12t28.5 12l329 329q9 9 13 20t4 22q0 11-4 22t-13 20L332-110q-12 12-28 11.5T276-111q-11-12-11.5-28t11.5-28l315-315Z" />
  </svg>
);

const Pagination = ({ page = 0, pageCount = 0, handler }: paginationPropTypes) => {
  const arr = getValues(page, pageCount);

  return (
    <div className="pagination">
      <button type="button" onClick={() => handler(page - 1)} disabled={page - 1 <= 0}>
        {arrowBackIosIcon}
      </button>
      {arr.map((x) => {
        const active = x == page ? "active" : "";
        return (
          <button type="button" key={x} className={active} onClick={() => handler(x)} disabled={x == page}>
            {x}
          </button>
        );
      })}
      <button type="button" onClick={() => handler(page + 1)} disabled={page >= pageCount}>
        {arrowForwardIosIcon}
      </button>
    </div>
  );
};

export default Pagination;
