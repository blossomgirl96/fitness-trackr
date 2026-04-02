import { useState } from "react";
import { deleteActivity } from "../api/activities";
import { useAuth } from "../auth/AuthContext";

export default function ActivityList({ activities, syncActivities }) {
  const { token } = useAuth();
  const [errors, setErrors] = useState({});

  const tryDeleteActivity = async (id) => {
    setErrors((prev) => ({ ...prev, [id]: null }));
    try {
      await deleteActivity(token, id);
      syncActivities();
    } catch (e) {
      setErrors((prev) => ({ ...prev, [id]: e.message }));
    }
  };

  return (
    <ul>
      {activities.map((activity) => (
        <li key={activity.id}>
          {activity.name}
          {token && (
            <button onClick={() => tryDeleteActivity(activity.id)}>
              Delete
            </button>
          )}
          {errors[activity.id] && (
            <p role="alert">{errors[activity.id]}</p>
          )}
        </li>
      ))}
    </ul>
  );
}
