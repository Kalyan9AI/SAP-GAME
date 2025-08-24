export default function AboutPage() {
  return (
    <main className="max-w-3xl mx-auto p-8 space-y-6">
      <h1 className="text-3xl sm:text-4xl font-bold">What is SAP?</h1>
      <p className="text-gray-700 dark:text-gray-300 leading-7">
        SAP is an enterprise software suite that helps businesses run core
        processes like finance, purchasing, inventory, sales, manufacturing,
        and human resources in a connected, standardized way. Instead of using
        separate tools for each department, SAP integrates data and workflows
        so teams can make decisions faster and with more accuracy.
      </p>
      <ul className="list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-300">
        <li>
          <span className="font-medium">FI/CO (Finance & Controlling):</span>
          Tracks money coming in and out, budgets, and profitability.
        </li>
        <li>
          <span className="font-medium">MM (Materials Management):</span>
          Manages purchasing, vendors, and inventory.
        </li>
        <li>
          <span className="font-medium">SD (Sales & Distribution):</span>
          Handles customer orders, deliveries, and billing.
        </li>
        <li>
          <span className="font-medium">PP (Production Planning):</span>
          Plans and executes manufacturing.
        </li>
        <li>
          <span className="font-medium">HCM (Human Capital Management):</span>
          Manages people, payroll, and org structures.
        </li>
      </ul>
      <p className="text-gray-700 dark:text-gray-300 leading-7">
        In the game, you will see everyday life scenarios and guess which SAP
        module or concept best matches. As you play, you&apos;ll learn how SAP
        mirrors real-world processes.
      </p>
    </main>
  );
}


