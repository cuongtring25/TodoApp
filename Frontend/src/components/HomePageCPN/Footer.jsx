import React from "react";

const Footer = ({ completedTasksCount = 0, activeTasksCount = 0 }) => {
  return (
    <>
      {completedTasksCount + activeTasksCount > 0 && (
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            {completedTasksCount > 0 && (
              <>
                🎉 Congratulation! you have done {completedTasksCount} jobs
                {activeTasksCount > 0 &&
                  `, only ${activeTasksCount} jobs left. cheer!`}
              </>
            )}

            {completedTasksCount === 0 && activeTasksCount > 0 && (
              <>Let do {activeTasksCount} jobs here!</>
            )}
          </p>
        </div>
      )}
    </>
  );
};

export default Footer;
