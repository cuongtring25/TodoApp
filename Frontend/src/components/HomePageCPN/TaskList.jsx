import React from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import TaskCard from "./TaskCard";
import { Circle } from "lucide-react";

const TaskList = ({ filter = "all", filterTasks, handleTaskChange }) => {
  if (!filterTasks || filterTasks.length === 0) {
    return (
      <Card className="p-8 text-center border-0 bg-gradient-card shadow-custom-md">
        <div className="space-y-3">
          <Circle className="mx-auto size-12 text-muted-foreground" />
          <div>
            <h3 className="font-medium text-foreground">
              {filter === "active"
                ? "Not found any active tasks."
                : filter === "completed"
                ? "There were no tasks completed."
                : "There were no task."}
            </h3>

            <p className="text-sm text-muted-foreground">
              {filter === "all"
                ? "Adding your task to do!"
                : `go to  "All" to see all tasks`}
            </p>
          </div>
        </div>
      </Card>
    );
  } else {
    return (
      <div>
        {filterTasks.map((sample, index) => (
          <TaskCard
            key={sample._id ?? index}
            index={index}
            task={sample}
            handleTaskChange={handleTaskChange}
          />
        ))}
      </div>
    );
  }
};

export default TaskList;
