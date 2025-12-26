import React, { useEffect, useState } from "react";
import Header from "../components/HomePageCPN/Header";
import StatsAndFilters from "@/components/HomePageCPN/StatsAndFilters";
import AddTask from "@/components/HomePageCPN/AddTask";
import TaskList from "@/components/HomePageCPN/TaskList";
import TaskListPagination from "@/components/HomePageCPN/TaskListPagination";
import DateTimeFilter from "@/components/HomePageCPN/DateTimeFilter";
import Footer from "@/components/HomePageCPN/Footer";
import { toast } from "sonner";
import api from "@/lib/axios";
import { visibleTaskLimit } from "@/lib/data";
const HomePage = () => {
  const [taskBuffer, setTaskBuffer] = useState([]);
  const [activeTasksCount, setActiveTasksCount] = useState(0);
  const [completeTasksCount, setCompleteTasksCount] = useState(0);
  const [filter, setFilter] = useState("all");
  const [dateQuery, setdateQuery] = useState("today");
  const [page, setPage] = useState(1);
  useEffect(() => {
    fetchTasks();
  }, [dateQuery]);
  useEffect(() => {
    setPage(1);
  }, [filter, dateQuery]);
  const fetchTasks = async () => {
    try {
      const res = await api.get(`/api/tasks/?filter=${dateQuery}`);
      setTaskBuffer(res.data.tasks);
      setActiveTasksCount(res.data.activeCount);
      setCompleteTasksCount(res.data.completeCount);
      console.log(res.data);
    } catch (error) {
      console.error("Lỗi xảy ra khi truy xuất tasks:", error);
      toast.error("Lỗi xảy ra khi truy xuất tasks.");
    }
  };
  const filteredTasks = taskBuffer.filter((task) => {
    switch (filter) {
      case "active":
        return task.status === "active";
      case "late":
        return task.status === "late";
      case "completed":
        return task.status === "completed";
      default:
        return true;
    }
  });
  const totalPages = Math.ceil(filteredTasks.length / visibleTaskLimit);
  const handleTaskChange = () => {
    fetchTasks();
    console.log(filter);
  };
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };
  const handleNext = () => {
    if (page < totalPages) {
      setPage((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (page > 1) {
      setPage((prev) => prev - 1);
    }
  };
  const handlePageChange = (newPage) => {
    setPage(newPage);
  };
  const visibleTasks = filteredTasks.slice(
    (page - 1) * visibleTaskLimit,
    page * visibleTaskLimit
  );
  if (visibleTasks.length === 0) {
    handlePrev();
  }
  return (
    <div className="min-h-screen w-full bg-white relative overflow-hidden">
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `
       radial-gradient(circle at center, #93c5fd, transparent)
     `,
        }}
      />
      <div className="container pt-8 mx-auto relative z-10">
        <div className="w-full max-w-2xl p-6 mx-auto space-y-6">
          <Header />
          <AddTask
            handleKeyPress={handleKeyPress}
            handleTaskChange={handleTaskChange}
          />
          <StatsAndFilters
            activeTasksCount={activeTasksCount}
            completedTaskCount={completeTasksCount}
            filter={filter}
            setFilter={setFilter}
          />
          <TaskList
            filter={filter}
            filterTasks={visibleTasks}
            handleTaskChange={handleTaskChange}
          />
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <TaskListPagination
              handleNext={handleNext}
              handlePrev={handlePrev}
              handlePageChange={handlePageChange}
              page={page}
              totalPages={totalPages}
            />
            <DateTimeFilter dateQuery={dateQuery} setDateQuery={setdateQuery} />
          </div>
          <Footer
            activeTasksCount={activeTasksCount}
            completedTasksCount={completeTasksCount}
          />
        </div>
      </div>
    </div>
  );
};

export default HomePage;
