import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-widget">
        <h3 className="sidebar-widget-title">ट्रेंडिंग खबरें</h3>
        <ol className="sidebar-trending">
          <li>दिल्ली में आज का मौसम</li>
          <li>शेयर बाजार में उछाल</li>
          <li>क्रिकेट: भारत ने मैच जीता</li>
          <li>नोएडा में नई मेट्रो लाइन</li>
          <li>बजट 2026 की तैयारी शुरू</li>
        </ol>
      </div>
    </aside>
  );
}

export default Sidebar;
