import SummaryCard from "../components/dashboard/SummaryCard";

function DashboardPage() {
    return (
        <div className="Dashboard-page">
            <h1>ГОЛОВНА</h1>

            <SummaryCard></SummaryCard>
        </div>

        <button type="button" className="dashboard-summary__add-btn">
          {PlusIcon}
          Додати транзакцію
        </button>
      </section>
    </div>
  );
};

export default DashboardPage;