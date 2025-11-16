"use client";

const Dashboard: React.FC = () => {
  return (
    <div className="w-full">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
          Welcome to Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Manage your product, sales, and API transactions efficiently
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"></div>
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            Recent Activities
          </h2>
          <div className="space-y-4"></div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            Pending Approvals
          </h2>
          <div className="space-y-4"></div>
        </div>
      </div>
    </div>
  );
};
export default Dashboard;
