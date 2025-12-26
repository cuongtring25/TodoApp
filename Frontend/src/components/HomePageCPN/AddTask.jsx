import React, { useState } from "react";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { toast } from "sonner";

import api from "@/lib/axios";
const AddTask = ({ handleTaskChange, handleKeyPress }) => {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("study");
  const handleSubmit = async () => {
    if (title.trim()) {
      try {
        const res = await api.post("/api/tasks/", {
          title: title,
          category: category,
        });
        toast.success("Adding task successfully");
        console.log(res.data);
        handleTaskChange();
      } catch (error) {
        console.log(error);
        toast.error("Failed to add task.");
      }
      setTitle("");
      setCategory("study");
    } else {
      toast.error("You need to enter tasks!!");
    }
  };

  return (
    <Card className="p-6 border-0 bg-gradient-card shadow-custom-lg">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 sm:flex-row sm:items-center"
      >
        <Input
          type="text"
          placeholder="enter work"
          className="h-12 text-base bg-slate-50 sm:flex-1 border-border/50 focus:border-primary/50 focus:ring-primary/20"
          value={title}
          onChange={(even) => setTitle(even.target.value)}
          onKeyPress={handleKeyPress}
        />
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="h-12 w-1/3 text-base bg-slate-50 border border-border/50">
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
        <Button
          disabled={!title.trim()}
          type="submit"
          variant="gradient"
          size="xl"
          className="px-6"
        >
          <Plus className="size-5" />
          Add
        </Button>
      </form>
    </Card>
  );
};

export default AddTask;
