import React from 'react';
import { StyleSheet } from 'react-native';
import { Dialog, Portal, Text } from 'react-native-paper';


const DialogComponent = ({ show, hideDialog }: any) => {

  return (
    <Portal>
      <Dialog style={{paddingVertical:10}} visible={show} onDismiss={hideDialog}>
        <Dialog.Content>
          <Text variant="bodyMedium" style={{textAlign:'center'}} >
            Please enter both email and password.
          </Text>
        </Dialog.Content>
      </Dialog>
    </Portal>
  )
}

export default DialogComponent

const styles = StyleSheet.create({})