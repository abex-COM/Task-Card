import TaskCard from "../components/TaskCard";

const Tasks = () => {
  const tasks = [
    { title: "Read Quran - Surah Al-Baqarah", dueDate: "2025-09-02" },
    { title: "Complete React Assignment", dueDate: "2025-09-03" },
    { title: "Attend Friday Prayer", dueDate: "2025-09-05" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">My Tasks</h1>
      {tasks.map((task, index) => (
        <TaskCard key={index} title={task.title} dueDate={task.dueDate} />
      ))}
    </div>
  );
};

export default Tasks;
