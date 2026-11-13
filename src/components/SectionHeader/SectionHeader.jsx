import { Link } from "react-router-dom";
import "./SectionHeader.css";

function SectionHeader({ title, link }) {
  return (
    <div className="section-header">
      <h2 className="section-title">{title}</h2>
      {link && (
        <Link to={link} className="section-link">
          सभी देखें →
        </Link>
      )}
    </div>
  );
}

export default SectionHeader;
