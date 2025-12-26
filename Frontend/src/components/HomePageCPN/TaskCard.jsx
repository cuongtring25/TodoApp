import React, { useState } from "react";
import { Card } from "../ui/card";
import { cn } from "@/lib/utils";
import {
  Calendar,
  CheckCircle2,
  Circle,
  SquarePen,
  Trash2,
} from "lucide-react";
import { Button } from "../ui/button";
import api from "@/lib/axios";
import { toast } from "sonner";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Input } from "../ui/input";

const TaskCard = ({ index, task, handleTaskChange }) => {
  const [isEditting, setIsEditting] = useState(false);
  const [UpdatedTitle, setUpdatedTitle] = useState(task.title || "");
  const [UpdatedCategory, setUpdatedCategory] = useState(
    task.category || "other"
  );
  const deleteTask = async (TaskID) => {
    try {
      const res = await api.delete(`/api/tasks/${TaskID}`);
      toast.success("deleted tasks successfully");
      handleTaskChange();
    } catch (error) {
      console.log("delete error: ", error);
    }
  };
  const updateTask = async (Title, Category) => {
    try {
      setIsEditting(false);
      const res = await api.put(`/api/tasks/${task._id}`, {
        title: Title,
        category: Category,
      });
      toast.success("update success");
      handleTaskChange();
    } catch (error) {
      console.log("found error while updating", error);
    }
  };
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      updateTask(UpdatedTitle, UpdatedCategory);
      handleTaskChange();
    }
  };
  const toggleTaskCompleteBtn = async () => {
    try {
      if (task.status === "active") {
        const res = await api.put(`/api/tasks/${task._id}`, {
          status: "completed",
          completeAt: new Date().toISOString(),
        });
      } else {
        const res = await api.put(`/api/tasks/${task._id}`, {
          status: "active",
          completeAt: null,
        });
      }
      toast.success("");
      handleTaskChange();
    } catch (error) {
      console.log("changing ", error);
      toast.error("error");
    }
  };
  return (
    <Card
      className={cn(
        "p-3 m-3 bg-gradient-card border-0 shadow-custom-md hover:shadow-custom-lg transition-all duration-200 animate-fade-in group",
        task.status === "completed" && "opacity-75"
      )}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          className={cn(
            "flex-shrink-0 size-8 rounded-full transition-all duration-200",
            task.status === "completed"
              ? "text-success hover:text-success/80"
              : "text-muted-foreground hover:text-primary"
          )}
          onClick={toggleTaskCompleteBtn}
        >
          {task.status === "completed" ? (
            <CheckCircle2 className="size-5" />
          ) : (
            <Circle className="size-5" />
          )}
        </Button>

        <div className="flex-1 min-w-0">
          {isEditting ? (
            <>
              <Input
                placeholder="what to do?"
                className="flex-1 w-1/2 m-1 h-12 text-base border-border/50 focus:border-primary/50 focus:ring-primary/20"
                type="text"
                value={UpdatedTitle}
                onChange={(e) => setUpdatedTitle(e.target.value)}
                onKeyPress={handleKeyPress}
                onBlur={() => {
                  setIsEditting(false);
                  setUpdatedTitle(task.title || "");
                }}
              />
              <Select
                value={UpdatedCategory}
                onValueChange={(value) => {
                  updateTask(UpdatedTitle, value);
                }}
                onBlur={() => {
                  setIsEditting(false);
                  setUpdatedCategory(task.category || "other");
                }}
              >
                <SelectTrigger className="w-1/2 text-base bg-slate-50">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="study">study</SelectItem>
                  <SelectItem value="exercise">exercise</SelectItem>
                  <SelectItem value="work">work</SelectItem>
                  <SelectItem value="personal">personal</SelectItem>
                  <SelectItem value="shopping">shopping</SelectItem>
                  <SelectItem value="other">other</SelectItem>
                </SelectContent>
              </Select>
            </>
          ) : (
            <div
              className={cn(
                "text-base flex flex-col transition-all duration-200",
                task.status === "completed"
                  ? "line-through text-muted-foreground"
                  : "text-foreground"
              )}
            >
              <div className="">{task.title}</div>
              <div className="text-blue-600/25 dark:text-sky-400/25">
                ({task.category})
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 mt-1">
            <Calendar className="size-3 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">
              {new Date(task.createdAt).toLocaleString()}
            </span>
            {task.completeAt && (
              <>
                <span className="text-xs text-muted-foreground"> - </span>
                <Calendar className="size-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">
                  {new Date(task.completeAt).toLocaleString()}
                </span>
              </>
            )}
          </div>
        </div>

        <div className="hidden gap-2 group-hover:inline-flex animate-slide-up">
          <Button
            variant="ghost"
            size="icon"
            className="flex-shrink-0 transition-colors size-8 text-muted-foreground hover:text-info"
            onClick={() => {
              setIsEditting(true);
            }}
          >
            <SquarePen className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="flex-shrink-0 transition-colors size-8 text-muted-foreground hover:text-destructive"
            onClick={() => deleteTask(task._id)}
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default TaskCard;
