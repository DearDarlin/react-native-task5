import useTheme from "@/hooks/useTheme";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Text, TouchableOpacity, View } from "react-native";
import { createStyles } from "./ItemNote.styles";
import { Id } from "@/convex/_generated/dataModel";

type ItemNoteProps = {
  id: Id<"notes">;
  text: string;
  completed: boolean;
  deleteNote: (id: Id<"notes">) => void;
  toggleNote: (id: Id<"notes">) => void;
};

export const ItemNote = ({
  text,
  completed,
  id,
  deleteNote,
  toggleNote,
}: ItemNoteProps) => {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <View style={[styles.noteItem, completed && styles.noteItemCompleted]}>
      <View style={styles.noteContent}>
        
        <TouchableOpacity
          style={styles.checkboxContainer}
          onPress={() => toggleNote(id)}
        >
          <View style={[styles.checkbox, completed && styles.checkboxChecked]}>
            {completed && (
              <Text style={[styles.checkmark, { color: colors.success }]}>
                ✓
              </Text>
            )}
          </View>
        </TouchableOpacity>

        <Text style={[styles.noteText, completed && styles.noteTextCompleted]}>
          {text}
        </Text>

        <TouchableOpacity
          style={[styles.noteButton, styles.noteButtonDelete]}
          onPress={() => deleteNote(id)}
        >
          <Ionicons
            name="close-circle-outline"
            size={20}
            color={colors.surface}  
          />
        </TouchableOpacity>

      </View>
    </View>
  );
};
