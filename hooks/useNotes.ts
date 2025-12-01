import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useMemo } from "react";

export function useNotes() {
  const notes = useQuery(api.notes.getNotes);

  const addNoteMutation = useMutation(api.notes.addNote);
  const removeNoteMutation = useMutation(api.notes.remove);
  const toggleNoteMutation = useMutation(api.notes.toggle);
  const removeAllMutation = useMutation(api.notes.removeAll);

  const isLoading = notes === undefined;

  const {
    totalNotes,
    completedNotes,
    activeNotes,
    completionRate,
    todayNotes,
  } = useMemo(() => {
    if (!notes) {
      return {
        totalNotes: 0,
        completedNotes: 0,
        activeNotes: 0,
        completionRate: 0,
        todayNotes: 0,
      };
    }

    const total = notes.length;
    const completed = notes.filter((n) => n.completed).length;
    const active = notes.filter((n) => !n.completed).length;

    const rate = total === 0 ? 0 : Math.round((completed / total) * 100);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayCount = notes.filter((n) => {
      const created = new Date(n._creationTime);
      return created >= today;
    }).length;

    return {
      totalNotes: total,
      completedNotes: completed,
      activeNotes: active,
      completionRate: rate,
      todayNotes: todayCount,
    };
  }, [notes]);


  const addNote = async (text: string) => {
    await addNoteMutation({ text });
  };

  const removeNote = async (id: Id<"notes">) => {
    await removeNoteMutation({ id });
  };

  const toggleNote = async (id: Id<"notes">) => {
    await toggleNoteMutation({ id });
  };

  const removeAll = async () => {
    await removeAllMutation({});
  };

  return {
    notes: notes ?? [],
    totalNotes,
    completedNotes,
    activeNotes,
    completionRate,
    todayNotes,
    addNote,
    removeNote,
    toggleNote,
    removeAll,
    isLoading,
  };
}
