import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

// Encryptor class
export class Encryptor {
  
  static encrypt(value: string): string {
    let newStr = '';

    if (value.length !== 0) {
      for (let i = 0; i < value.length; i++) {
        const ch = value.charAt(i);

        switch (ch) {
          case 'a':
            newStr += 'M';
            break;
          case 'b':
            newStr += '2';
            break;
          case 'c':
            newStr += 'G';
            break;
          case 'd':
            newStr += '-';
            break;
          case 'e':
            newStr += '8';
            break;
          case 'f':
            newStr += 'K';
            break;
          case 'g':
            newStr += '=';
            break;
          case 'h':
            newStr += 'W';
            break;
          case 'i':
            newStr += '[';
            break;
          case 'j':
            newStr += '1';
            break;
          case 'k':
            newStr += 'E';
            break;
          case 'l':
            newStr += 'C';
            break;
          case 'm':
            newStr += ']';
            break;
          case 'n':
            newStr += 'S';
            break;
          case 'o':
            newStr += '0';
            break;
          case 'p':
            newStr += '4';
            break;
          case 'q':
            newStr += '9';
            break;
          case 'r':
            newStr += 'I';
            break;
          case 's':
            newStr += '\\';
            break;
          case 't':
            newStr += '7';
            break;
          case 'u':
            newStr += ';';
            break;
          case 'v':
            newStr += '3';
            break;
          case 'w':
            newStr += ':';
            break;
          case 'x':
            newStr += 'o';
            break;
          case 'y':
            newStr += ',';
            break;
          case 'z':
            newStr += '}';
            break;

          case 'A':
            newStr += 'U';
            break;
          case 'B':
            newStr += '/';
            break;
          case 'C':
            newStr += '5';
            break;
          case 'D':
            newStr += '.';
            break;
          case 'E':
            newStr += 'g';
            break;
          case 'F':
            newStr += 'i';
            break;
          case 'G':
            newStr += '{';
            break;
          case 'H':
            newStr += '|';
            break;
          case 'I':
            newStr += '6';
            break;
          case 'J':
            newStr += 'O';
            break;
          case 'K':
            newStr += '<';
            break;
          case 'L':
            newStr += 'q';
            break;
          case 'M':
            newStr += 'x';
            break;
          case 'N':
            newStr += '+';
            break;
          case 'O':
            newStr += 'Q';
            break;
          case 'P':
            newStr += 'e';
            break;
          case 'Q':
            newStr += '_';
            break;
          case 'R':
            newStr += ')';
            break;
          case 'S':
            newStr += '(';
            break;
          case 'T':
            newStr += '*';
            break;
          case 'U':
            newStr += '&';
            break;
          case 'V':
            newStr += 'k';
            break;
          case 'W':
            newStr += '^';
            break;
          case 'X':
            newStr += 'B';
            break;
          case 'Y':
            newStr += '%';
            break;
          case 'Z':
            newStr += 'c';
            break;

          case '1':
            newStr += '$';
            break;
          case '2':
            newStr += 'v';
            break;
          case '3':
            newStr += '#';
            break;
          case '4':
            newStr += '@';
            break;
          case '5':
            newStr += 'a';
            break;
          case '6':
            newStr += '!';
            break;
          case '7':
            newStr += 'm';
            break;
          case '8':
            newStr += 's';
            break;
          case '9':
            newStr += 'Z';
            break;
          case '0':
            newStr += 'w';
            break;

          case ' ':
            newStr += ' ';
            break;
          case '!':
            newStr += 't';
            break;
          case '@':
            newStr += 'b';
            break;
          case '#':
            newStr += 'F';
            break;
          case '$':
            newStr += 'V';
            break;
          case '%':
            newStr += 'Y';
            break;
          case '^':
            newStr += 'A';
            break;
          case '&':
            newStr += 'd';
            break;
          case '*':
            newStr += 'R';
            break;
          case '(':
            newStr += 'y';
            break;
          case ')':
            newStr += 'X';
            break;
          case '_':
            newStr += 'J';
            break;
          case '+':
            newStr += 'u';
            break;
          case '{':
            newStr += 'T';
            break;
          case '}':
            newStr += 'f';
            break;
          case '|':
            newStr += 'H';
            break;
          case '[':
            newStr += 'n';
            break;
          case ']':
            newStr += 'D';
            break;
          case '\\':
            newStr += 'j';
            break;
          case ':':
            newStr += 'P';
            break;
          case ';':
            newStr += 'p';
            break;
          case ',':
            newStr += 'N';
            break;
          case '.':
            newStr += 'r';
            break;
          case '/':
            newStr += 'L';
            break;
          case '<':
            newStr += 'l';
            break;
          case '>':
            newStr += 'z';
            break;
          case '?':
            newStr += 'h';
            break;
          case '-':
            newStr += '~';
            break;
          case 'ñ':
            newStr += 'ñ';
            break;

          default:
            newStr += 'null';
            break;
        }
      }
    }

    return newStr;
  }

  /**
   * For decrypting data that you need to save on your database
   */
  static decrypt(value: string): string {
    let newStr = '';

    if (value.length !== 0) {
      for (let i = 0; i < value.length; i++) {
        const ch = value.charAt(i);

        switch (ch) {
          case 'M':
            newStr += 'a';
            break;
          case '2':
            newStr += 'b';
            break;
          case 'G':
            newStr += 'c';
            break;
          case '-':
            newStr += 'd';
            break;
          case '8':
            newStr += 'e';
            break;
          case 'K':
            newStr += 'f';
            break;
          case '=':
            newStr += 'g';
            break;
          case 'W':
            newStr += 'h';
            break;
          case '[':
            newStr += 'i';
            break;
          case '1':
            newStr += 'j';
            break;
          case 'E':
            newStr += 'k';
            break;
          case 'C':
            newStr += 'l';
            break;
          case ']':
            newStr += 'm';
            break;
          case 'S':
            newStr += 'n';
            break;
          case '0':
            newStr += 'o';
            break;
          case '4':
            newStr += 'p';
            break;
          case '9':
            newStr += 'q';
            break;
          case 'I':
            newStr += 'r';
            break;
          case '\\':
            newStr += 's';
            break;
          case '7':
            newStr += 't';
            break;
          case ';':
            newStr += 'u';
            break;
          case '3':
            newStr += 'v';
            break;
          case ':':
            newStr += 'w';
            break;
          case 'o':
            newStr += 'x';
            break;
          case ',':
            newStr += 'y';
            break;
          case '}':
            newStr += 'z';
            break;

          case 'U':
            newStr += 'A';
            break;
          case '/':
            newStr += 'B';
            break;
          case '5':
            newStr += 'C';
            break;
          case '.':
            newStr += 'D';
            break;
          case 'g':
            newStr += 'E';
            break;
          case 'i':
            newStr += 'F';
            break;
          case '{':
            newStr += 'G';
            break;
          case '|':
            newStr += 'H';
            break;
          case '6':
            newStr += 'I';
            break;
          case 'O':
            newStr += 'J';
            break;
          case '<':
            newStr += 'K';
            break;
          case 'q':
            newStr += 'L';
            break;
          case 'x':
            newStr += 'M';
            break;
          case '+':
            newStr += 'N';
            break;
          case 'Q':
            newStr += 'O';
            break;
          case 'e':
            newStr += 'P';
            break;
          case '_':
            newStr += 'Q';
            break;
          case ')':
            newStr += 'R';
            break;
          case '(':
            newStr += 'S';
            break;
          case '*':
            newStr += 'T';
            break;
          case '&':
            newStr += 'U';
            break;
          case 'k':
            newStr += 'V';
            break;
          case '^':
            newStr += 'W';
            break;
          case 'B':
            newStr += 'X';
            break;
          case '%':
            newStr += 'Y';
            break;
          case 'c':
            newStr += 'Z';
            break;

          case '$':
            newStr += '1';
            break;
          case 'v':
            newStr += '2';
            break;
          case '#':
            newStr += '3';
            break;
          case '@':
            newStr += '4';
            break;
          case 'a':
            newStr += '5';
            break;
          case '!':
            newStr += '6';
            break;
          case 'm':
            newStr += '7';
            break;
          case 's':
            newStr += '8';
            break;
          case 'Z':
            newStr += '9';
            break;
          case 'w':
            newStr += '0';
            break;

          case ' ':
            newStr += ' ';
            break;
          case 't':
            newStr += '!';
            break;
          case 'b':
            newStr += '@';
            break;
          case 'F':
            newStr += '#';
            break;
          case 'V':
            newStr += '$';
            break;
          case 'Y':
            newStr += '%';
            break;
          case 'A':
            newStr += '^';
            break;
          case 'd':
            newStr += '&';
            break;
          case 'R':
            newStr += '*';
            break;
          case 'y':
            newStr += '(';
            break;
          case 'X':
            newStr += ')';
            break;
          case 'J':
            newStr += '_';
            break;
          case 'u':
            newStr += '+';
            break;
          case 'T':
            newStr += '{';
            break;
          case 'f':
            newStr += '}';
            break;
          case 'H':
            newStr += '|';
            break;
          case 'n':
            newStr += '[';
            break;
          case 'D':
            newStr += ']';
            break;
          case 'j':
            newStr += '\\';
            break;
          case 'P':
            newStr += ':';
            break;
          case 'p':
            newStr += ';';
            break;
          case 'N':
            newStr += ',';
            break;
          case 'r':
            newStr += '.';
            break;
          case 'L':
            newStr += '/';
            break;
          case 'l':
            newStr += '<';
            break;
          case 'z':
            newStr += '>';
            break;
          case 'h':
            newStr += '?';
            break;
          case '~':
            newStr += '-';
            break;
          case 'ñ':
            newStr += 'ñ';
            break;

          default:
            newStr += 'null';
            break;
        }
      }
    }

    return newStr;
  }
}

export default function EncryptorTool() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [mode, setMode] = useState<'encrypt' | 'decrypt'>('encrypt');
  const [copied, setCopied] = useState(false);

  const handleProcess = () => {
    if (!input) {
      setOutput('Please enter text');
      return;
    }
    setOutput(
      mode === 'encrypt'
        ? Encryptor.encrypt(input)
        : Encryptor.decrypt(input)
    );
  };

  const handleCopy = async () => {
    await Clipboard.setStringAsync(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setInput('');
    setOutput('');
    setCopied(false);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <View style={styles.header}>
          <Ionicons name="lock-closed" size={28} color="#247f73" />
          <Text style={styles.title}>Text Encryptor</Text>
        </View>

        <View style={styles.toggle}>
          <TouchableOpacity
            style={[styles.toggleBtn, mode === 'encrypt' && styles.active]}
            onPress={() => setMode('encrypt')}
          >
            <Ionicons name="lock-closed" size={18} color="#fff" />
            <Text style={styles.toggleText}>Encrypt</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.toggleBtn, mode === 'decrypt' && styles.active]}
            onPress={() => setMode('decrypt')}
          >
            <Ionicons name="lock-open" size={18} color="#fff" />
            <Text style={styles.toggleText}>Decrypt</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>
          {mode === 'encrypt' ? 'Text to Encrypt' : 'Encrypted Text'}
        </Text>
        <TextInput
          value={input}
          onChangeText={setInput}
          multiline
          style={styles.textarea}
          placeholder="Enter text..."
          />

          {input.length > 0 && (
      <TouchableOpacity onPress={handleClear} style={styles.iconButton}>
        <Ionicons name="refresh" size={22} color="#247f73" />
      </TouchableOpacity>
    )}

    <TouchableOpacity style={styles.button} onPress={handleProcess}>
          <Text style={styles.buttonText}>
            {mode === 'encrypt' ? 'Encrypt Message' : 'Decrypt Message'}
          </Text>
        </TouchableOpacity>

        {!!output && (
          <View>
            <View style={styles.outputHeader}>
              <Text style={styles.label}>Result</Text>
              <View style={styles.iconButtons}>
                <TouchableOpacity onPress={handleCopy} style={styles.iconButton}>
                  {copied
                    ? <Ionicons name="checkmark" size={22} color="#247f73" />
                    : <Ionicons name="copy-outline" size={22} color="#247f73" />
                  }
                </TouchableOpacity>
                <TouchableOpacity onPress={handleClear} style={styles.iconButton}>
                  <Ionicons name="trash-outline" size={22} color="#ef4444" />
                </TouchableOpacity>
              </View>
            </View>
            <Text selectable style={styles.output}>{output}</Text>
          </View>
        )}

        <Text style={styles.info}>
          Character substitution cipher for database encryption.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
  flexGrow: 1,
  padding: 20,
  justifyContent: 'space-evenly',
  backgroundColor: '#fff',
},

 card: {
  maxWidth: 720,
  alignSelf: 'center',
  width: '100%',
  backgroundColor: '#fff',
  borderRadius: 16,
  padding: 20,
  elevation: 5,
},

  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
  },
  toggle: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  toggleBtn: {
    flex: 1,
    backgroundColor: '#9ca3af',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  active: {
    backgroundColor: '#247f73',
  },
  toggleText: {
    color: '#fff',
    fontWeight: '600',
  },
  label: {
    fontWeight: '600',
    marginBottom: 6,
    marginTop: 10,
  },
  textarea: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    minHeight: 100,
  },
  button: {
    backgroundColor: '#247f73',
    padding: 14,
    borderRadius: 8,
    marginTop: 16,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    textAlign: 'center',
  },
  outputHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
  },
  iconButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  iconButton: {
    padding: 4,
  },
  output: {
    backgroundColor: '#f3f4f6',
    padding: 12,
    borderRadius: 8,
    marginTop: 6,
  },
  info: {
    marginTop: 20,
    fontSize: 13,
    color: '#2563eb',
    textAlign: 'center',
  },
});