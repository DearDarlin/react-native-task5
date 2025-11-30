import useTheme from "@/hooks/useTheme";
import { Modal, Text, TextInput, TouchableOpacity, View } from "react-native";
import { createStyles } from "./ModalNotes.styles";

interface ModalNotesProps {
  modalVisible: boolean;
  setModalVisible: (modalVisible: boolean) => void;
  textNote: string;
  setTextNote: (textNote: string) => void;
  addNote: () => void;
}

function ModalNotes({
  modalVisible,
  setModalVisible,
  textNote,
  setTextNote,
  addNote,
}: ModalNotesProps) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <Modal animationType="fade" transparent={true} visible={modalVisible}>
      <View style={[styles.modalOverlay, { backgroundColor: colors.shadow + "55" }]}>
        <View style={[styles.modalContent, { backgroundColor: colors.surface }]}>
          
          <Text style={[styles.modalTitle, { color: colors.text }]}>
            Додати нотатку
          </Text>

          <TextInput
            style={[styles.modalInput, { color: colors.text, borderColor: colors.border }]}
            value={textNote}
            onChangeText={setTextNote}
            placeholder="Введіть текст нотатки..."
            placeholderTextColor={colors.textMuted}
            multiline
            numberOfLines={3}
          />

          <View style={styles.modalButtonsContainer}>
            
            <TouchableOpacity
              style={[styles.modalButton, { backgroundColor: colors.primary }]}
              onPress={() => {
                addNote();
                setModalVisible(false);
              }}
            >
              <Text style={[styles.modalButtonText, { color: colors.surface }]}>
                Додати
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.modalCancelButton, { backgroundColor: colors.danger }]}
              onPress={() => setModalVisible(false)}
            >
              <Text style={[styles.modalCancelButtonText, { color: colors.surface }]}>
                Відміна
              </Text>
            </TouchableOpacity>

          </View>
        </View>
      </View>
    </Modal>
  );
}

export default ModalNotes;
