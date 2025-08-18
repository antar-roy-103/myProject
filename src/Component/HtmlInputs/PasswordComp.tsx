import React, {useState} from 'react';
import {View, TextInput, StyleSheet, TouchableOpacity} from 'react-native';
import {FontAwesomeIcon} from '@fortawesome/react-native-fontawesome';
import {faEye, faEyeSlash} from '@fortawesome/free-solid-svg-icons';

interface PasswordInputProps {
  name?: string;
  value: string;
  placeholderTextColor?: string;
  onBlur?: () => void;
  onChange: (text: string) => void;
  placeholder?: string;
  style?: object;
}

const PasswordComp: React.FC<PasswordInputProps> = props => {
  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => {
    setShowPassword(prev => !prev);
  };

  return (
    <View style={styles.container}>
      <TextInput
        secureTextEntry={!showPassword}
        value={props.value}
        placeholder={props.placeholder}
        onBlur={props.onBlur}
        onChangeText={props.onChange}
        style={[styles.input, props.style]}
        placeholderTextColor={props.placeholderTextColor}
        maxLength={4}
        contextMenuHidden={true}
      />
      <TouchableOpacity
        onPress={toggleShowPassword}
        style={styles.iconContainer}>
        <FontAwesomeIcon
          icon={showPassword ? faEye : faEyeSlash}
          size={18}
          color="#666"
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    width: '100%',
    justifyContent: 'center',
  },
 input: {
    width: '100%',
    borderWidth: 0.6,
    borderRadius: 8,
    padding: 10,
    marginBottom: 2,
  },
  iconContainer: {
    position: 'absolute',
    right: 12,
    top: 14,
  },
});

export default PasswordComp;
