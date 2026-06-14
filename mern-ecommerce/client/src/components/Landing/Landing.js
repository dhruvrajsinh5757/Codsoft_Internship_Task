import "./Landing.css";
import { Link } from "react-router-dom";
import { Button } from "@mui/material";

const Landing = () => {
  return (
    <div className="landing__container">
      <div className="landing__ambient landing__ambient--one"></div>
      <div className="landing__ambient landing__ambient--two"></div>
      <div className="landing__content">
        <div className="landing__header__container">
          <div className="landing__header">
            <span className="landing__eyebrow">Spring / Summer 2026</span>
            <h1 className="landing__header__main">
              Timeless style for the modern wardrobe.
            </h1>
            <p className="landing__header__copy">
              Explore curated collections of premium apparel — crafted with
              intention, designed for effortless elegance in every moment.
            </p>
            <div className="landing__actions">
              <Link to="/shop">
                <Button
                  variant="contained"
                  sx={{
                    width: "200px",
                    height: "50px",
                    borderRadius: "999px",
                    fontWeight: "700",
                    fontSize: "0.82rem",
                    letterSpacing: "0.08em",
                    backgroundColor: "var(--accent)",
                    color: "var(--accent-contrast)",
                    boxShadow: "var(--shadow)",
                    "&:hover": {
                      backgroundColor: "var(--accent-hover)",
                    },
                  }}
                >
                  SHOP NOW
                </Button>
              </Link>
              <Link to="/category/women">
                <Button
                  variant="outlined"
                  sx={{
                    width: "190px",
                    height: "50px",
                    borderRadius: "999px",
                    fontWeight: "700",
                    fontSize: "0.82rem",
                    letterSpacing: "0.08em",
                    borderColor: "var(--text)",
                    borderWidth: "1.5px",
                    color: "var(--text)",
                    backgroundColor: "transparent",
                    "&:hover": {
                      backgroundColor: "var(--text)",
                      color: "var(--accent-contrast)",
                      borderColor: "var(--text)",
                    },
                  }}
                >
                  WOMEN'S EDIT
                </Button>
              </Link>
            </div>
            <div className="landing__stats">
              <div className="landing__stat">
                <span className="landing__stat__value">200+</span>
                <span className="landing__stat__label">New arrivals</span>
              </div>
              <div className="landing__stat">
                <span className="landing__stat__value">Free</span>
                <span className="landing__stat__label">Shipping over $75</span>
              </div>
              <div className="landing__stat">
                <span className="landing__stat__value">4.9★</span>
                <span className="landing__stat__label">Customer rating</span>
              </div>
            </div>
          </div>
        </div>
        <div className="landing__image__container">
          <div className="landing__image__frame">
            <div className="landing__image__placeholder">
              <span className="landing__image__placeholder__text">SHEMA</span>
              <span className="landing__image__placeholder__sub">Est. 2026</span>
            </div>
          </div>
          <div className="landing__floating-card landing__floating-card--top">
            <span className="landing__floating-card__label">Editor's Pick</span>
            <strong>Refined silhouettes for every occasion</strong>
          </div>
          <div className="landing__floating-card landing__floating-card--bottom">
            <span className="landing__floating-card__label">Trending</span>
            <strong>Linen layers &amp; tailored essentials</strong>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
